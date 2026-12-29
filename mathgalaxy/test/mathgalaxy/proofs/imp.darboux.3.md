# 固定中心点的 Moser 同伦
`imp.darboux` · 推出 · strong 边 · 根 `../`

`thm.symplectic-normal-form` 辛标准形定理 + `lem.poincare-lemma` Poincaré 引理 + `thm.maximal-flow` 极大流定理 + `thm.cartan-formula` Cartan 公式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.differential-chain-rule` 切映射的链式法则 → `thm.darboux` Darboux 定理

**公共存在区间。** 对时间与空间的乘积上的自治场 $\partial_t+X_t$ 应用极大流定理。从 $(0,0)$ 出发的轨道为 $(t,0)$，故极大流的开定义域含 $[0,1]\times\{(0,0)\}$。由紧性，缩小初始邻域后，所有初值 $(0,x)$ 的解均存在到时间 $1$。记空间部分为 $\varphi_t(x)$，反向流给出其到像的光滑逆，且 $\varphi_1$ 的像为包含原点的开集。

> 续见 proofs/imp.darboux.4.md
