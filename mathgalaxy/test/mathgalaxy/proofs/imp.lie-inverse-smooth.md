# 对 $(x,y)\mapsto(x,xy)$ 用逆映射定理
`imp.lie-inverse-smooth` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `prop.differential-chain-rule` 切映射的链式法则 + `def.group` 群 → `prop.lie-inverse-smooth` 取逆映射的光滑性

固定 $g\in G$。左平移 $L_g$ 是乘法限制到 $\{g\}\times G$，故光滑，它的逆 $L_{g^{-1}}$ 同理光滑。由 `prop.differential-chain-rule`，两者的微分互逆，所以 $\mathrm d(L_g)_{g^{-1}}:T_{g^{-1}}G\to T_eG$ 是线性同构。

考虑光滑映射
$$\Phi:G\times G\to G\times G,\qquad \Phi(x,y)=(x,xy).$$
由群公理，它是双射，逆映射为 $(x,z)\mapsto(x,x^{-1}z)$。在点 $(g,g^{-1})$ 处，$\mathrm d\Phi$ 对两个因子写成分块下三角形，对角块是恒等映射和 $\mathrm d(L_g)_{g^{-1}}$，故可逆。取图卡并应用 `thm.inverse-function` 的光滑情形，$\Phi$ 把 $(g,g^{-1})$ 的某个开邻域双射到 $(g,e)$ 的一个开邻域，局部逆光滑。因为 $\Phi$ 是整体双射，局部逆就是 $\Phi^{-1}$ 的限制。

> 续见 proofs/imp.lie-inverse-smooth.2.md
