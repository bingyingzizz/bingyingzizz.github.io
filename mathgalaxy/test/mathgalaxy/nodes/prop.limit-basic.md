# 极限的基本性质　`prop.limit-basic`
极限的唯一性、有界性与保号性
layer 21 · 命题 · 实数与极限 · 数学分析
[在星图里打开](../#n=prop.limit-basic)　·　[节点索引](../index.md)

所属主题 · [数列极限](./def.sequence-limit.md)

设数列 $\{x_n\} \subseteq \mathbb{R}$ 收敛到 $x$。则：

**(i) 唯一性**：若 $x_n \to x$ 且 $x_n \to x'$，则 $x = x'$；

**(ii) 有界性**：存在 $M$ 使 $|x_n| \le M$ 对一切 $n$ 成立；

**(iii) 保号性**：若 $x > 0$，则存在 $N$ 使 $n \ge N$ 时 $x_n > x/2 > 0$；若 $x < 0$，则存在 $N$ 使 $n \ge N$ 时 $x_n < x/2 < 0$；

**(iv) 子列**：任何子列 $x_{n_k} \to x$，其中 $n_1<n_2<\cdots$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.evt`](../nodes/thm.evt.md) 最值定理

- …另有出边，续页见 [第 3 页](./prop.limit-basic.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.limit-basic.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.1.6–2.1.7, 2.1.14–2.1.17

> 说明见 `notes/prop.limit-basic.md`

引用：`prop.limit-basic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
