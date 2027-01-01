# 在固定紧邻域应用 Cauchy 高阶导数公式估计误差
`imp.holomorphic-derivative-convergence` · 推出 · strong 边 · 根 `../`

`thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.cauchy-higher-derivative` 高阶导数公式 + `thm.evt` 最值定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.holomorphic-derivative-convergence` 全纯函数列的导数收敛

由 `thm.weierstrass-convergence`，$f$ 全纯。空紧集上的一致收敛条件真空成立。给定非空紧集 $K\subseteq\Omega$，若 $\Omega\ne\mathbb C$，到补集的距离函数由三角不等式连续，在 $K$ 上处处为正。按 `thm.evt`，可取其最小值的一半为 $r>0$。全平面情形取 $r=1$。于是 $L=\{\zeta:\operatorname{dist}(\zeta,K)\le r\}\subseteq\Omega$，且 $L$ 闭而有界，由 `cor.heine-borel` 知它紧。对每个 $z\in K$，在以 $z$ 为中心、半径为 $r$ 的圆上对 $f_k-f$ 应用高阶导数公式，得


> 续见 proofs/imp.holomorphic-derivative-convergence.2.md
