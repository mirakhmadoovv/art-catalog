#!/usr/bin/env bash
# Проверка залитого каталога тем же путём, которым ходит витрина.
#
#   backend/scripts/verify-catalog.sh
#
# Всё, что печатается со словом ПРОБЛЕМА, требует разбирательства.
# Скрипт read-only: только GET-запросы и SELECT'ы.
#
# curl нужен --globoff: в фильтрах Strapi квадратные скобки, а без флага
# curl принимает их за свой glob-синтаксис и молча возвращает пустоту.
set -uo pipefail

API=${API:-http://localhost:1337/api}
LOCALES=(uz ru en)
FAILED=0

get() { curl -s --globoff "$API/$1"; }
total() { get "$1?locale=$2&pagination[pageSize]=1" | python3 -c 'import json,sys; print(json.load(sys.stdin)["meta"]["pagination"]["total"])' 2>/dev/null || echo "ERR"; }
psql_q() { docker compose exec -T strapi_db psql -U strapi -d strapi -tA -c "$1"; }
problem() { echo "  ПРОБЛЕМА: $*"; FAILED=1; }

echo "=== Количество записей по локалям"
for type in artworks countries museums categories techniques authors; do
  printf '  %-12s' "$type"
  first=""
  for locale in "${LOCALES[@]}"; do
    count=$(total "$type" "$locale")
    printf '%s=%-5s' "$locale" "$count"
    [ -z "$first" ] && first="$count"
    [ "$count" != "$first" ] && MISMATCH="$type"
  done
  echo
done
[ -n "${MISMATCH:-}" ] && problem "у «$MISMATCH» локали разошлись — есть недосозданные переводы"

echo
# Пустая связь — не всегда ошибка: у части работ Wikidata просто не знает
# музея, а материал не ложится в наш курируемый справочник техник. Но если
# таких работ много, значит белый список отстал от данных.
echo "=== Связи и изображения (единичные пропуски законны, массовые — нет)"
TOLERANCE=5
for rel in author museum category technique; do
  n=$(psql_q "select count(*) from artworks a
              where a.published_at is not null and a.locale='uz'
                and not exists (select 1 from artworks_${rel}_lnk l where l.artwork_id = a.id);")
  printf '  без %-10s %s' "$rel:" "$n"
  if [ "$n" != "0" ]; then
    psql_q "select string_agg(a.slug, ', ') from artworks a
            where a.published_at is not null and a.locale='uz'
              and not exists (select 1 from artworks_${rel}_lnk l where l.artwork_id = a.id);" |
      sed 's/^/  -> /' | tr -d '\n'
  fi
  echo
  # Автор обязателен всегда: работа без автора — это дефект отбора.
  [ "$rel" = "author" ] && [ "$n" != "0" ] && problem "$n картин без автора"
  [ "$rel" != "author" ] && [ "$n" -gt "$TOLERANCE" ] && problem "$n картин без «$rel» — белый список отстал от данных"
done
no_image=$(psql_q "select count(*) from artworks a
                   where a.published_at is not null and a.locale='uz'
                     and not exists (select 1 from files_related_mph f
                                     where f.related_id = a.id
                                       and f.related_type = 'api::artwork.artwork');")
echo "  без изображения: $no_image"
[ "$no_image" != "0" ] && problem "$no_image картин без изображения"

echo
echo "=== Слаги должны совпадать во всех локалях (иначе переключатель языка даёт 404)"
divergent=$(psql_q "select count(*) from (
                      select document_id from artworks where published_at is not null
                      group by document_id having count(distinct slug) > 1) t;")
echo "  картин с разными слагами: $divergent"
[ "$divergent" != "0" ] && problem "$divergent картин ломают переключение языка"

echo
echo "=== Заполненность строк (описания только на uz — это ожидаемо)"
psql_q "select locale,
               count(*) filter (where title is null or title = '') as bez_nazvaniya,
               count(*) filter (where slug is null or slug = '')   as bez_slaga,
               count(*) filter (where description is null)          as bez_opisaniya
        from artworks where published_at is not null group by locale order by locale;" |
  awk -F'|' '{printf "  %-4s без названия: %-4s без слага: %-4s без описания: %s\n", $1, $2, $3, $4}'
empty=$(psql_q "select count(*) from artworks where published_at is not null and (title is null or title='' or slug is null or slug='');")
[ "$empty" != "0" ] && problem "$empty записей без названия или слага"

echo
echo "=== Топ по популярности (должны быть узнаваемые вещи)"
get "artworks?locale=uz&sort=popularity:desc&pagination[pageSize]=5" |
  python3 -c 'import json,sys
for a in json.load(sys.stdin)["data"]:
    print("  %4s  %s" % (a.get("popularity"), a["title"]))' || problem "не смог прочитать сортировку по популярности"

echo
echo "=== Атрибуция"
no_src=$(psql_q "select count(*) from artworks where published_at is not null and locale='uz' and (source_url is null or license is null);")
echo "  картин без source_url или license: $no_src"
[ "$no_src" != "0" ] && problem "$no_src картин без атрибуции PD"

echo
if [ "$FAILED" = "0" ]; then echo "Всё сошлось."; else echo "Есть расхождения — см. пометки ПРОБЛЕМА выше."; fi
exit $FAILED
