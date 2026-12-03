"""include/*.html을 읽어 파일 직접 열기용 include 캐시만 갱신한다.

일반 HTTP 미리보기에서는 js/include.js가 헤더·푸터 파일을 직접 요청한다.
각 페이지의 HTML에는 헤더·푸터 본문을 합치거나 복제하지 않는다.
Python 표준 라이브러리만 사용한다.
"""

import json
from pathlib import Path


def main():
    root = Path(__file__).resolve().parent
    fragments = {
        path.relative_to(root).as_posix(): path.read_text(encoding="utf-8").strip()
        for path in sorted((root / "include").glob("*.html"))
    }
    contents = json.dumps(fragments, ensure_ascii=False, indent=2)
    output = (
        "/* 자동 생성 파일: include/*.html 수정 후 python build.py로 갱신하세요. */\n"
        f"window.siteIncludes = {contents};\n"
    )
    target = root / "js" / "include-cache.js"
    target.write_text(output, encoding="utf-8")
    print(f"파일 직접 열기용 공통 조각 {len(fragments)}개 갱신 완료")


if __name__ == "__main__":
    main()
