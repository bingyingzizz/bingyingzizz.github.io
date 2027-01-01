# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 + `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

**逼近。** 对 $n=-1$ 同样用 $S_{-1,\lambda}=\mathcal P$，其前一项为零。给定 $f \in C(S_{n}, M)$ 与 $\eta > 0$。$f$ 连续，故由 `prop.stone-locally-constant-dense`，可用在 $S_{n}$ 的有限闭开分划各块上取常值的函数一致逼近 $f$，误差小于 $\eta$。逆极限的闭开集都来自某个有限层（紧性），故有 $\lambda$ 与 $f_{\lambda} : S_{n,\lambda} \to M$ 使 

> 续见 proofs/imp.stone-cech-1-bounded.8.md
