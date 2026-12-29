# 依测度 Cauchy　`def.cauchy-in-measure`
依测度 Cauchy 序列
layer 21 · 定义 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=def.cauchy-in-measure)　·　[节点索引](../index.md)

相关性质与结果 · [依测度 Cauchy ⟹ 收敛](./thm.cauchy-in-measure.md)

实值或复值可测函数列 $\{f_n\}$ 是**依测度 Cauchy 的**，当且仅当

$$\forall\varepsilon > 0, \mu(\{x : |f_n(x) - f_m(x)| \ge \varepsilon\}) \to 0\quad  (m, n \to \infty)$$

即：在测度意义下，下标够大之后各项彼此越来越近。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.cauchy-in-measure.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.cauchy-in-measure.3.md)

refs: Folland, Real Analysis, §2.4

## 说明
阈值写成大于或大于等于不影响定义，将正阈值减半即可比较。极限存在性见 `thm.cauchy-in-measure`，唯一性见 `prop.measure-limit-unique`。

引用：`def.cauchy-in-measure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
