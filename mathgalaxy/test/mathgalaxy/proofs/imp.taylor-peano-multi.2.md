# 低一阶 Taylor 展开与紧集上一致连续性给出一致 Peano 余项
`imp.taylor-peano-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor-multi` 多元 Taylor 公式 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.mixed-partials` 混合偏导相等 + `prop.differential-directions` 全微分决定方向导数 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `prop.taylor-peano-multi` 多元 Taylor–Peano 公式

逐分量使用 `thm.taylor-multi` 的 $k-1$ 阶 Lagrange 展开（每一分量允许各自的中值参数 $\theta_j$），减去中心处第 $k$ 阶项。第 $j$ 个分量的余项是
$$R_j(a,h)=\sum_{|\alpha|=k}\frac{\partial^\alpha f_j(a+\theta_jh)-\partial^\alpha f_j(a)}{\alpha!}h^\alpha,\quad 0<\theta_j<1.$$
当 $0<\|h\|\le r<\delta$，所有偏导之差的绝对值至多为一个与 $a,j,\alpha$ 无关、趋于零的模 $\omega(r)$，因为这里只有有限个分量与偏导。又 $|h^\alpha|\le\|h\|^k$，于是存在只依赖 $n,m,k$ 的常数 $C$ 使 

> 续见 proofs/imp.taylor-peano-multi.3.md
