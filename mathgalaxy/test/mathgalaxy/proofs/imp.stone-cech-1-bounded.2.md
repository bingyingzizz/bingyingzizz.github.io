# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 + `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

等式给出 $d^2=0$，且 $d^n$ 的界为 $n+2$。当 $S$ 为空时 $S_0$ 亦为空，各项为零；以下设 $S$ 非空。要证：对每个 $n \ge -1$、$f \in C^{n}$、$\varepsilon > 0$，有 $s \in C^{n-1}$ 使 $\|f - d s\| \le \|d f\| + \varepsilon$。

> 续见 proofs/imp.stone-cech-1-bounded.3.md
