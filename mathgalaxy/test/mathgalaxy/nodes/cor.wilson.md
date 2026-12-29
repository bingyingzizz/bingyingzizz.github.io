# Wilson 定理　`cor.wilson`
Wilson 定理：用阶乘同余判定素数
layer 21 · 推论 · 整除与同余 · 数论
[在星图里打开](../#n=cor.wilson)　·　[节点索引](../index.md)

整数 $p \ge 2$：$p$ 是素数 $\iff$ $(p - 1)! \equiv -1 \pmod p$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.wilson.2.md)

refs: 华罗庚《数论导引》第二章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lecture 18, Problems 18.4(d) and 18.5(c), p. 102（素数方向；反向见此处证明）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
Wilson 定理给出素性的充要条件。直接计算阶乘模 $n$ 需要逐项相乘，通常不适合检验很大的整数。

合数情形要注意 $n=4$。此时 $3!\equiv2\pmod4$，而大于四的合数都满足 $(n-1)!\equiv0\pmod n$。

引用：`cor.wilson`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
