# 二次剩余　`def.quadratic-residue`
二次剩余与二次非剩余
layer 19 · 定义 · 二次剩余与原根 · 数论
[在星图里打开](../#n=def.quadratic-residue)　·　[节点索引](../index.md)

相关性质与结果 · [模奇素数的二次剩余计数](./prop.quadratic-residue-count.md)

设 $p$ 是奇素数，$a$ 为整数，$p \nmid a$。若同余方程

$$x^{2} \equiv a \pmod p$$

有解，称 $a$ 是模 $p$ 的**二次剩余**；否则称**二次非剩余**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.quadratic-residue.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.quadratic-residue.3.md)

refs: 华罗庚《数论导引》第三章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Lecture 20, p. 108（非零二次剩余及非剩余）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
非零平方恰占非零剩余类的一半，见 `prop.quadratic-residue-count`。若把平方同余问题推广到奇合数，`def.jacobi-symbol` 的值为正一不能保证方程有解。

引用：`def.quadratic-residue`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
