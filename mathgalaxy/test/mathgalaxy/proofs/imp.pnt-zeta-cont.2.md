# 分部求和给出 $\zeta(s)=s/(s-1)-s\int\{x\}x^{-s-1}dx$
`imp.pnt-zeta-cont` · 推出 · strong 边 · 根 `../`

`prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `thm.dct` 控制收敛定理 + `def.analytic-continuation` 解析延拓 + `lem.abel-summation-integral` Abel 分部求和的积分形式 → `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0）

$$\zeta(s)=s\int_{1}^{\infty}x\cdot x^{-s-1}\,\mathrm{d}x-s\int_{1}^{\infty}\{x\}x^{-s-1}\,\mathrm{d}x=\frac{s}{s-1}-s\int_{1}^{\infty}\{x\}x^{-s-1}\,\mathrm{d}x.$$

右端积分在 $\operatorname{Re}s>0$ 上绝对收敛（被 $x^{-\operatorname{Re}s-1}$ 控制）。在任意内点附近可取 $\delta>0$ 使实部大于 $\delta$，一阶参数导数由可积函数 $x^{-1-\delta}\log x$ 控制。沿参数线段积分可知差商也受此控制，由支配收敛可在积分号下求导。因此该积分全纯，上式给出 $\operatorname{Re}s>0$ 上的亚纯延拓；唯一极点是 $s=1$，来自 $s/(s-1)$，留数 $1$。∎
