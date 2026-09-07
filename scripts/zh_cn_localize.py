#!/usr/bin/env python3
"""Apply mainland China terminology preferences after OpenCC t2s."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTS = {".html", ".js", ".json", ".md", ".css", ".cjs"}
SKIP_PARTS = {".git", "node_modules", "tests/__screenshots__", "t2s_convert.py", "zh_cn_localize.py"}

# Longer phrases first to avoid partial collisions.
REPLACEMENTS: list[tuple[str, str]] = [
    ("多益题海", "托业题海"),
    ("多益学习", "托业学习"),
    ("多益", "托业"),
    ("纽西兰", "新西兰"),
    ("介系词", "介词"),
    ("应用程式", "应用程序"),
    ("作业系统", "操作系统"),
    ("资料库", "数据库"),
    ("资料夹", "文件夹"),
    ("伺服器", "服务器"),
    ("记忆体", "内存"),
    ("硬碟", "硬盘"),
    ("软体", "软件"),
    ("萤幕", "屏幕"),
    ("滑鼠", "鼠标"),
    ("印表机", "打印机"),
    ("扫瞄器", "扫描仪"),
    ("预设", "默认"),
    ("汇出", "导出"),
    ("汇入", "导入"),
    ("登入", "登录"),
    ("登出", "退出"),
    ("搜寻", "搜索"),
    ("连结", "链接"),
    ("连线", "连接"),
    ("网路", "网络"),
    ("资讯", "信息"),
    ("品质", "质量"),
    ("透过", "通过"),
    ("选单", "菜单"),
    ("导览", "导航"),
    ("字汇", "词汇"),
    ("单字本", "单词本"),
    ("单字复习", "单词复习"),
    ("单字", "单词"),
    ("程式码", "代码"),
    ("程式", "程序"),
    ("档案", "文件"),
    ("储存", "存储"),
    ("文法", "语法"),
    ("简讯", "短信"),
    ("影片", "视频"),
    ("相簿", "相册"),
    ("行事历", "日历"),
    ("身分证", "身份证"),
    ("身分", "身份"),
    ("馀", "余"),
    # 著 → 着 only for verb-complement / particle uses; keep 著 in 著作权/显著/著名
    ("不急著", "不急着"),
    ("试著", "试着"),
    ("沿著", "沿着"),
    ("接著", "接着"),
    ("跟著", "跟着"),
    ("放著", "放着"),
    ("带著", "带着"),
    ("穿著", "穿着"),
    ("端著", "端着"),
    ("拿著", "拿着"),
    ("著手", "着手"),
    ("倚靠著", "倚靠着"),
    ("空著", "空着"),
    ("著重", "着重"),
    ("著实", "着实"),
]


def apply(text: str) -> str:
    out = text
    for src, dst in REPLACEMENTS:
        if src in out:
            out = out.replace(src, dst)
    return out


def main() -> None:
    changed: list[str] = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or path.suffix.lower() not in EXTS:
            continue
        rel = path.relative_to(ROOT).as_posix()
        if any(part in rel for part in SKIP_PARTS):
            continue
        raw = path.read_text(encoding="utf-8")
        if not re.search(r"[\u4e00-\u9fff]", raw):
            continue
        out = apply(raw)
        if out != raw:
            path.write_text(out, encoding="utf-8", newline="\n")
            changed.append(rel)
    print(f"localized={len(changed)}")
    for item in changed:
        print(item)


if __name__ == "__main__":
    main()
