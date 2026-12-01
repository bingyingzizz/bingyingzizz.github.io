# Riemann 重排定理　`thm.riemann-rearrangement`
定理（Riemann）：条件收敛级数可以重排成任意和
layer 26 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.riemann-rearrangement)　·　[节点索引](../index.md)

设实级数 $\sum a_n$ **条件收敛**（收敛但不绝对收敛）。则对任意 $s\in\overline{\mathbb{R}}$（实数或 $\pm\infty$），都存在双射 $\sigma:\mathbb{N}\to\mathbb{N}$ 使

$$\sum_{n=1}^{\infty} a_{\sigma(n)}=s$$

并且存在重排使部分和不存在扩展实极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [nodes/thm.riemann-rearrangement.2.md](./thm.riemann-rearrangement.2.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

## 说明
有限目标的构造交替越过目标值。各次越界的误差由最后一项控制，严格正负项及零项都按各自下标顺序取出。

引用：`thm.riemann-rearrangement`（内容 v0.9.5）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
