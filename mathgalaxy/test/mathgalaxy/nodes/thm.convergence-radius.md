# 收敛半径　`thm.convergence-radius`
Cauchy–Hadamard 收敛半径
layer 28 · 定理 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=thm.convergence-radius)　·　[节点索引](../index.md)

设 $\sum a_n (x - x_0)^{n}$ 是幂级数，令（约定 $1/0 = +\infty$、$1/{+\infty} = 0$）

$$R := \frac{1}{\limsup_{n \to \infty} \sqrt[n]{|a_n|}}$$

则：$|x - x_0| < R$ 时级数**绝对收敛**；$|x - x_0| > R$ 时级数**发散**；仅当 $0<R<+\infty$ 时，边界 $|x-x_0|=R$ 的收敛性需要另行判断。中心 $x_0$ 总是绝对收敛，即使 $R=0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.convergence-radius.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./thm.convergence-radius.6.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 3.39（收敛半径，根值判据见 Theorem 3.33）

> 说明见 `notes/thm.convergence-radius.md`

引用：`thm.convergence-radius`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
