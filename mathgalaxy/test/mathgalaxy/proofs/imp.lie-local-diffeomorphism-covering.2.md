# 左平移局部微分同胚并用核分解原像
`imp.lie-local-diffeomorphism-covering` · 推出 · strong 边 · 根 `../`

`def.lie-group` Lie 群 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.covering-space` 覆叠空间 + `def.connected` 连通与连通分量 → `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠

事实上，若 $p(x)=p(a)p(w)$ 且 $w\in U$，则 $k=a^{-1}xw^{-1}\in\ker p$ 且 $x=akw$。若 $akw=ak_1w_1$，其中 $w,w_1\in U$、$k,k_1\in\ker p$，则 $p(w)=p(w_1)$，故 $w=w_1$、$k=k_1$。每个 $akU$ 被 $p$ 微分同胚地映到 $p(a)V$，所以 $p$ 是覆叠映射。 核是闭集，因为它是单位元的原像。由上述局部微分同胚，$U\cap\ker p=\{e\}$；再用核中元素的左平移，核中每个点均孤立，故核离散。
