# 一致 Cauchy 列　`def.uniform-cauchy`
一致 Cauchy 列
layer 23 · 定义 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=def.uniform-cauchy)　·　[节点索引](../index.md)

相关性质与结果 · [实值函数列的一致 Cauchy 准则](./prop.uniform-cauchy-criterion.md)

设 $f_n:X\to\mathbb R$。称 $\{f_n\}$ 是**一致 Cauchy 列**，当且仅当

$$\forall \varepsilon > 0,\ \exists N,\ \forall m, n \ge N,\ \forall x \in X :\ |f_m(x) - f_n(x)| < \varepsilon$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.uniform-cauchy.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.uniform-cauchy.3.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 7.8（用两个函数值之差检验一致收敛）

## 说明
用上确界判断两项是否一致接近见 `prop.uniform-sup-criterion`。判断是否存在一致极限见 `prop.uniform-cauchy-criterion`。逐点 Cauchy 条件允许起始下标依赖于点，不能据此断言有统一的下标。

引用：`def.uniform-cauchy`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
