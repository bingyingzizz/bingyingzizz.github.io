# L¹ 收敛 ⟹ 依测度收敛　`prop.L1-implies-measure`
$L^{1}$ 收敛蕴含依测度收敛
layer 30 · 命题 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=prop.L1-implies-measure)　·　[节点索引](../index.md)

所属主题 · [五种收敛](./def.convergence-modes.md)

若 $f_n \to f$ 于 $L^1$，则 $f_n \to f$ 依测度：

$$\int |f_n - f| \to 0 \implies f_n \xrightarrow{\ \mu\ } f$$

## 为什么成立（入边，证明在 proofs/）
- [`def.convergence-modes`](../nodes/def.convergence-modes.md) 五种收敛 + [`def.convergence-in-measure`](../nodes/def.convergence-in-measure.md) 依测度收敛 + [`prop.markov-integral`](../nodes/prop.markov-integral.md) Markov 不等式：Markov 不等式 $\implies L^{1}$ 收敛蕴含依测度收敛　[proofs/imp.L1-measure.md](../proofs/imp.L1-measure.md)

refs: Folland, Real Analysis, Prop. 2.29

- …另有入边，续页见 [第 2 页](./prop.L1-implies-measure.2.md)

## 说明
用 `prop.markov-integral` 估计每个固定阈值的超水平集。反方向的反例见 `prop.convergence-counterexamples` 第 (iii) 项。

引用：`prop.L1-implies-measure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
