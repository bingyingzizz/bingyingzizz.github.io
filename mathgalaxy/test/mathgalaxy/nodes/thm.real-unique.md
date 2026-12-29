# 完备有序域的唯一性　`thm.real-unique`
任何完备有序域都与 $\mathbb{R}$ 同构（构造无关性）
layer 24 · 定理 · 数系的构造 · 集合论+数学分析
[在星图里打开](../#n=thm.real-unique)　·　[节点索引](../index.md)

设 $K$ 是**完备有序域**，即每个非空有上界的子集都有上确界的有序域。则存在**唯一**的双射 $f : \mathbb{R} \to K$，它同时保持加法、乘法与序：

$$f(x + y) = f(x) + f(y), \qquad f(xy) = f(x)\,f(y), \qquad x \le y \iff f(x) \le f(y)$$

因此任意两个完备有序域之间都恰有一个保序的域同构。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.real-unique.2.md)

refs: Tao, Analysis I, Ch. 5（实数的构造）；J. Lebl, Basic Analysis I: Introduction to Real Analysis, online edition, Theorem 1.2.1（陈述，未证；本节点给出证明）, https://www.jirka.org/ra/html/sec_setofreals.html

> 说明见 `notes/thm.real-unique.md`

引用：`thm.real-unique`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
