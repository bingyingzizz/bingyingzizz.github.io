# 匹配 Taylor 多项式，再以局部有限的光滑权重延拓
`imp.kneser-glaeser-compact` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理

 $4r\le\rho(x)<8r$，最近网格点距 $x$ 至多 $r/4$，故符合条件且对应函数值为一。反之支集上 $2r\le\rho(x)\le10r$，故任一点附近仅有有限项，且重叠数由维数一致控制。令 $\theta_{r,c}=\varphi_{r,c}/\sum\varphi_{r,c}$，分母至少为一，求导得 $|D^\beta\theta_{r,c}(x)|\le C_\beta\rho(x)^{-|\beta|}$，因为各活动尺度均与 $\rho(x)$ 可比。

> 续见 proofs/imp.kneser-glaeser-compact.6.md
