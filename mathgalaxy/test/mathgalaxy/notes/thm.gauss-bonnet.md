# Gauss–Bonnet 定理　`thm.gauss-bonnet`　·　说明
根 `../`

**局部版是核心**（Gauss–Bonnet）：设紧区域 $D$ 同胚于闭圆盘，边界是满足上述正则性和角点条件的分段光滑简单闭曲线。则

$$\int_{D}K\,\mathrm{d}A+\int_{\partial D}k_{g}\,\mathrm{d}s+\sum_{i}(\pi-\alpha_{i}) = 2\pi .$$

（$\alpha_{i}$ 是 $\partial D$ 在角点处的内角。）整体版就是把它沿三角剖分求和，角落项在求和时自动整理成 $2\pi\chi$。仅有一条边界分支并不够，例如环面挖去一个开圆盘后欧拉示性数为负一。

**测地三角形的特例**：若拓扑圆盘 $T$ 的边界 $\partial T$ 的三条边都是测地线（$k_{g}\equiv0$），则 $\alpha_{1}+\alpha_{2}+\alpha_{3}-\pi = \int_{T}K\,\mathrm{d}A$ —— 内角和超出 $\pi$ 的部分，正好是高斯曲率的总量。

> 续见 notes/thm.gauss-bonnet.2.md
