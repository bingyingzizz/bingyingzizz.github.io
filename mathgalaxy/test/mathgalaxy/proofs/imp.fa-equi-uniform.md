# 在有限子覆盖中取最小半径
`imp.fa-equi-uniform` · 推出 · strong 边 · 根 `../`

`def.equicontinuous` 等度连续 + `def.compact` 紧 + `def.uniformly-equicontinuous` 一致等度连续 → `thm.equicontinuous-uniform` 等度连续与一致等度连续

空空间上结论自动成立。设 $K$ 非空，给定 $\varepsilon>0$。对每个 $a\in K$ 取 $r_a>0$，使 $\delta(z,a)<2r_a$ 时对所有 $f\in\mathcal H$ 都有 $d(f(z),f(a))<\varepsilon/2$。

由紧性取有限子覆盖 $B(a_i,r_{a_i})$，令 $r=\min_i r_{a_i}>0$。若 $\delta(x,y)<r$，取含 $x$ 的球 $B(a_i,r_{a_i})$，则 $\delta(y,a_i)<2r_{a_i}$。对所有 $f\in\mathcal H$，经由 $f(a_i)$ 用三角不等式得 $d(f(x),f(y))<\varepsilon$。

> 空空间情形显然。若 $K$ 非空，先在双倍半径内控制误差，再用原半径的球作邻域，取有限子覆盖。取所选各球原半径的最小值即可。这里直接使用 Lebesgue 数引理的证明思路。
