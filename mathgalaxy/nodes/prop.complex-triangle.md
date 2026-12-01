# 模长的三角不等式　`prop.complex-triangle`
命题：模长的三角不等式（含等号条件）
layer 22 · 命题 · 复变函数基础 · 复变函数
[在星图里打开](../#n=prop.complex-triangle)　·　[节点索引](../index.md)

**白话**：和的模不超过模的和；取等号的唯一情形是这些复数「方向一致」。

对任意 $z_1, \cdots, z_n \in \mathbb{C}$，

$$\left| \sum_{k=1}^{n} z_k \right| \le \sum_{k=1}^{n} |z_k|.$$

等号成立当且仅当：非零的那些 $z_k$ 有**相同的辐角**。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.absolute-implies-convergent`](../nodes/thm.absolute-implies-convergent.md) 绝对收敛 ⟹ 收敛

- …另有出边，续页见 [nodes/prop.complex-triangle.3.md](./prop.complex-triangle.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [nodes/prop.complex-triangle.2.md](./prop.complex-triangle.2.md)

refs: 王晓光《复变函数》笔记，第 1 章 · 两个不等式；Ahlfors, Complex Analysis, Ch. 1 · Complex Numbers

> 说明见 `notes/prop.complex-triangle.md`

引用：`prop.complex-triangle`（内容 v0.9.5）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
