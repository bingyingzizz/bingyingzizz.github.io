# Lie 导数　`def.lie-derivative`　·　说明
根 `../`

局部微分同胚 $F$ 可按 $F^*Y=(\mathrm dF)^{-1}\circ Y\circ F$ 拉回向量场。例如 $F(x)=2x$ 时，$F^*\partial_x=\tfrac12\partial_x$。一般光滑映射的微分未必可逆。
**流的定义域不完整时也成立**：$\varphi_{t}$ 只需在 $p$ 附近、$|t| < \varepsilon$ 有定义（`thm.flow-local` 就够），因为 Lie 导数只用 $t = 0$ 处的导数。
