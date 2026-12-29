# 拓扑生成满子景的比较引理
`imp.generating-site-comparison` · 推出 · strong 边 · 根 `../`

`def.topologically-generating` 拓扑生成集 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `lem.yoneda` 米田引理 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sieve` 筛 + `def.natural-transformation` 自然变换 → `prop.generating-site-comparison` 拓扑生成满子景的比较引理

**诱导拓扑。** 若 $R$ 在 $\mathcal T$ 中覆盖 $c$，则 $(R|_{\mathcal C})^+$ 也覆盖它。事实上沿 $R$ 中任一箭头拉回后，此筛包含从 $\mathcal C$ 的对象出发的全部箭头，由 `def.topologically-generating`、`prop.covering-sieves-filter` 和覆盖的传递性即得。满性给出 $S^+|_{\mathcal C}=S$，故对 $\mathcal C$ 中的 $v:d\to c$ 有 $v^*S=(v^*S^+)|_{\mathcal C}$，从而覆盖拉回稳定。若 $S$ 覆盖且另一筛 $D$ 沿每个 $s\in S$ 拉回均覆盖，则 $s^*D^+$ 包含 $(s^*D)^+$，故沿每个 $sw\in S^+$ 拉回 $D^+$ 也覆盖。由传递性 $D^+$ 覆盖。最大筛含恒等箭头，至此

> 续见 proofs/imp.generating-site-comparison.2.md
