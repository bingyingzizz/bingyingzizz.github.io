# 自然数与归纳集　`def.omega`
自然数与归纳集
layer 2 · 定义 · 数系的构造 · 集合论
[在星图里打开](../#n=def.omega)　·　[节点索引](../index.md)

相关性质与结果 · [自然数集存在](./thm.omega.md) · [自然数的良序性](./prop.nat-well-order.md)

令 $0=\emptyset$，$S(x)=x\cup\{x\}$ 称为 $x$ 的后继。若 $0\in I$ 且对每个 $x\in I$ 都有 $S(x)\in I$，称 $I$ 为**归纳集**。属于每个归纳集的集合称为**自然数**。全体自然数记作 $\omega$ 或 $\mathbb N$。在这一表示中，$m<n$ 表示 $m\in n$。

## 它能推出什么 / 谁在用它
- 被 [`ax.inf`](../nodes/ax.inf.md) 无穷公理 用

- …另有出边，续页见 [第 3 页](./def.omega.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.omega.2.md)

refs: A. Marks, Set Theory (2026-01-31), Definition 4.20

## 说明
例如 $1=S(0)=\{0\}$，$2=S(1)=\{0,1\}$。全体自然数构成最小归纳集见 `thm.omega`，证明与构造自然数上的函数分别使用 `thm.induction` 的两部分。

引用：`def.omega`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
