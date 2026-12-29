# Poisson 括号　`def.poisson-bracket`
Poisson 括号：函数之间的辛配对
layer 35 · 定义 · 辛流形与 Hamilton 力学 · 微分几何
[在星图里打开](../#n=def.poisson-bracket)　·　[节点索引](../index.md)

相关性质与结果 · [Poisson 括号的运算律](./prop.poisson-laws.md)

设 $(M, \omega)$ 是辛流形，$f, g \in C^{\infty}(M)$。**Poisson 括号**定义为

$$\{f, g\} := \omega(X_{f}, X_{g}) = -\iota_{X_{f}}\iota_{X_{g}}\omega = X_{g}(f) ,$$

其中 $X_{f}, X_{g}$ 是 $f$ 与 $g$ 的 Hamilton 向量场。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.poisson-bracket.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.poisson-bracket.3.md)

refs: Ana Cannas da Silva, Lectures on Symplectic Geometry, Definition 18.5；McDuff–Salamon, Introduction to Symplectic Topology, 3rd ed., §3.1, pp. 98–99

## 说明
$X_f$ 与 $X_g$ 的存在唯一性见 `prop.hamilton-flow`。坐标公式与 Jacobi 恒等式见 `prop.poisson-laws`，守恒判据见 `prop.poisson-conservation`。

引用：`def.poisson-bracket`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
