# 隐函数定理 $\implies$ 正则值的原像是子流形
`imp.regular-value` · 推出 · strong 边 · 根 `../`

`def.regular-value` 正则值与临界值 + `thm.implicit-function` 隐函数定理 + `cor.linear-full-rank` 秩与单满射判据 + `prop.det-invertible` 行列式非零与可逆性 → `thm.regular-value` 正则值原像定理

**第二步：局部求解。** 写 $x_0=(u_0,v_0)$。对 $F(u,v)=f(u,v)-c$ 有 $F(x_0)=0$ 且 $D_vF(x_0)$ 可逆。隐函数定理给出开邻域 $V\ni u_0$、$W\ni v_0$ 及 $C^1$ 函数 $g:V\to W$，在 $V\times W$ 内 $F(u,v)=0$ 当且仅当 $v=g(u)$。

**第三步：认出图。** 由第二步，

$$f^{-1}(c)\cap(V\times W)=\{(u,g(u)):u\in V\}.$$

任一原像点附近都有这样的图像，故得到 $n-m$ 维嵌入子流形。若 $f$ 光滑，由 $Dg=-(D_vF)^{-1}D_uF$（在图像上取值）逐阶提升正则性，即得光滑图像。

> 局部同胚于开球只刻画拓扑性质。$y=|x|$ 的图像同胚于实线，但在原点没有唯一切线，因而不是 $C^1$ 嵌入曲线。
