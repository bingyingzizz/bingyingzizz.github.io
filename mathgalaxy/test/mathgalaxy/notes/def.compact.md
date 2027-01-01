# 紧　`def.compact`　·　说明
根 `../`

紧性只涉及开集。闭集判据见 `prop.compact-fip`，闭子空间与连续像的性质见 `prop.compact-basic-operations`。

距离空间中的三种刻画见 `thm.metric-compact-equiv`。一般空间中紧与列紧的区别见 `prop.compact-vs-sequential`。

例子：$[a, b] \subseteq \mathbb{R}$ 紧（Heine–Borel，`cor.heine-borel`）；$\mathbb{R}$ 不紧（$\{(-n, n)\}$ 没有有限子覆盖）；$(0, 1]$ 不紧。一般拓扑里的标准例子见 `def.chaus`、`thm.tykhonov`（任意积仍紧）。

紧空间是 `def.paracompact` 的特例：任意开覆盖的有限子覆盖本身就是开加细，取全空间作每一点的邻域即可验证局部有限。这里两定义均不强加 Hausdorff 分离性；不能反推仿紧空间紧。
