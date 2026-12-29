# 在 Banach 积空间上反演分块下三角导数
`imp.implicit-function-banach` · 推出 · strong 边 · 根 `../`

`thm.inverse-function-banach` 逆映射定理（Banach 版） + `prop.frechet-calculus` Fréchet 导数的基本性质 → `thm.implicit-function-banach` 隐函数定理（Banach 版）

给积空间赋予最大范数；Cauchy 列在两分量上分别收敛，故积空间完备。令 $\Phi:U\to E\times G$ 为 $\Phi(x,y)=(x,F_0(x,y))$。它是 $C^1$ 的。在任一点记 $A=D_xF_0$、$B=D_yF_0$，其导数是分块下三角算子

$$D\Phi(h,k)=(h,Ah+Bk).$$

若 $B$ 是拓扑同构，则 $(u,v)\mapsto (u,B^{-1}(v-Au))$ 给出有界逆；反过来若 $D\Phi$ 有有界逆，将其限制在 $\{0\}\times G$，由第一分量不变可知它恰将 $(0,v)$ 送到 $(0,B^{-1}v)$，故 $B$ 也是拓扑同构。

在 $(a,b)$ 处应用 Banach 空间逆映射定理，得开邻域 $O\subset U$、$P\ni(a,0)$ 和 $C^1$ 逆映射 $\Theta:P\to O$。定理给出 $D\Theta(\Phi(x,y))=D\Phi(x,y)^{-1}$，故 $O$ 上每一点的 $B$ 都有有界逆。

> 续见 proofs/imp.implicit-function-banach.2.md
