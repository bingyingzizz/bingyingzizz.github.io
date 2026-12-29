# 形式幂级数　`def.formal-power-series`
形式幂级数：只做形式运算，不谈收敛
layer 8 · 定义 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=def.formal-power-series)　·　[节点索引](../index.md)

相关性质与结果 · [形式幂级数的运算](./prop.formal-series-laws.md)

设 $R$ 是交换环。一个 $R$ 上的**形式幂级数**是一列系数 $(a_n)_{n \ge 0}$（$a_n \in R$），形式地写成
$$\sum_{n \ge 0} a_n x^n .$$
它在 $R[[x]]$ 中：加法逐项相加，乘法用 Cauchy 乘积
$$\Bigl(\sum a_n x^n\Bigr)\Bigl(\sum b_n x^n\Bigr) := \sum_{n \ge 0}\Bigl(\sum_{k=0}^{n} a_k b_{n-k}\Bigr)x^n .$$
$x$ 只是一个**形式变量**；$x$ 不代入任何数值，也不问级数是否收敛。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.formal-power-series.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.formal-power-series.3.md)

refs: P. J. Cameron, Notes on counting, §1.2, pp. 5–7, Proposition 1.1

> 说明见 `notes/def.formal-power-series.md`

引用：`def.formal-power-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
