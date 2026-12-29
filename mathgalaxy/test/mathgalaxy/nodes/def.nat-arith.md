# 自然数的加法与乘法　`def.nat-arith`
自然数上的加法与乘法（由递推定义）
layer 3 · 定义 · 数系的构造 · 集合论
[在星图里打开](../#n=def.nat-arith)　·　[节点索引](../index.md)

相关性质与结果 · [自然数加法与乘法的存在唯一性](./prop.nat-arith-existence.md) · [自然数的序与运算](./prop.nat-order-arithmetic.md) · [自然数的运算律](./thm.nat-arith-laws.md)

设 $\omega = \mathbb{N}$，$S(n) := n \cup \{n\}$，$0 := \emptyset$。用**递推定义**在 $\omega$ 上定义两个运算。

**加法**：对每个固定的 $m$，$n \mapsto m + n$ 是满足下式的函数 $g : \omega \to \omega$：

$$m + 0 := m, \qquad m + S(n) := S(m + n)$$

**乘法**：同样地，

$$m \cdot 0 := 0, \qquad m \cdot S(n) := m \cdot n + m$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.nat-arith.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.nat-arith.3.md)

refs: K. Kunen, Set Theory (1980), I.7, Lemmas 7.18(2)(4), 7.20(2)(4), pp. 20–21（递推等式）

> 说明见 `notes/def.nat-arith.md`

引用：`def.nat-arith`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
