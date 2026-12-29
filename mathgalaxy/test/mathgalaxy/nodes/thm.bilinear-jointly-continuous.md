# 分别连续双线性映射联合连续　`thm.bilinear-jointly-continuous`
一个因子完备时分别连续的双线性映射联合连续
layer 26 · 定理 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=thm.bilinear-jointly-continuous)　·　[节点索引](../index.md)

设 $E,F,G$ 是同一标量域上的赋范空间，$F$ 完备，$B:E\times F\to G$ 是双线性映射。若对每个 $x\in E$，$B(x,\cdot)$ 连续，且对每个 $y\in F$，$B(\cdot,y)$ 连续，则 $B$ 联合连续，且存在常数 $C>0$ 使

$$\|B(x,y)\|\le C\|x\|\|y\|\qquad(x\in E,\ y\in F).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.bilinear-jointly-continuous.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed., Theorem 2.17, p. 52（原书以第一因子为 F 空间，此处交换两因子）

## 说明
固定 $x$ 后，$B(x,\cdot)$ 是有界线性算子。两因子中只需一个完备，可将它作为算子族的定义域，另一个因子的单位球作为指标集。双线性不可省。例如原点取零的 $xy/(x^2+y^2)$ 分别连续，但沿 $x=y\ne0$ 恒为 $1/2$。

引用：`thm.bilinear-jointly-continuous`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
