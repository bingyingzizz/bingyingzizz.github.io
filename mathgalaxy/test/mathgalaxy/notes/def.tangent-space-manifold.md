# 切空间　`def.tangent-space-manifold`　·　说明
根 `../`

**为什么不能用差商**：$\mathbb{R}^{n}$ 里切向量是 $(\gamma(t)-\gamma(0))/t$ 的极限，需要减法；流形上没有减法，能用的只有「坐标 + 链式法则」，所以定义必须写成「在某张卡里速度相同」这种**变换相容**的样子。

相切关系的良定义性、坐标基与导子刻画见 `prop.tangent-space-coordinates`。切丛的光滑结构见 `prop.tangent-bundle-smooth`。

⚠️ **记号陷阱**：$\partial_{i}(p)$ 是**向量**，$\mathrm{d}x^{i}(p)$ 是它的对偶**余向量**（$\mathrm{d}x^{i}(\partial_{j}) = \delta^{i}_{\ j}$）。

在曲面上，这两组向量与余向量分别是坐标切基及其对偶基；一般坐标基不必正交归一。对欧氏三维空间中的定向正则曲面片，另选适配单位正交标架时，其余标架见 `lem.adapted-frame`。

> 续见 notes/def.tangent-space-manifold.2.md
