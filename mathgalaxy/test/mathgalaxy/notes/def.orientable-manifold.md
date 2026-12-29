# 可定向流形　`def.orientable-manifold`　·　说明
根 `../`

**图册判据。** 正维无边流形上，定向等价于选择一个极大定向图册。定向图册是任意两张相交图卡 $(U,\varphi)$、$(V,\psi)$ 的转移满足
$$\det\Bigl(\mathrm d(\psi\circ\varphi^{-1})_x\Bigr)>0\qquad (x\in\varphi(U\cap V))$$
的图册。允许带边时，统一使用附符号的图册判据；维数一采用固定负半空间模型时不一定能选全正的图卡。 这两种描述何时等价及正负图卡的精确条件，见 `prop.manifold-orientation-atlas`。正维时同一方向的两组基之间的变基行列式为正，坐标导子基的换卡见 `prop.tangent-space-boundary-coordinates`。标架只须在各点附近选取，无须有全局标架。

**定向的个数。** 非空连通正维无边可定向流形恰有两个定向；在不连通的可定向流形上，各连通分量独立选择；有关无边正维的体积形式及相反定向的证明见 `prop.volume-form-orientation`。

> 续见 notes/def.orientable-manifold.2.md
