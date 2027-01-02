# 层覆盖与平展空间的开覆盖
`imp.qc-etale-open-images` · 推出 · strong 边 · 根 `../`

`def.quasi-compact` 拟紧对象 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `def.etale-space` 平展空间 + `prop.etale-space-sheaf-equiv` 层与平展空间的等价 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 → `prop.qc-sheaf-etale` 拟紧层与紧的平展空间

由 `prop.etale-space-sheaf-equiv`，这里的层范畴是拓扑斯。由 `prop.topos-covering-epi`，标准拓扑的覆盖族正是联合满族。先将族的余积映到目标层。余积是逐项余积的层化，其截面局部来自某一支。故由 `prop.sheaf-epi-criterion`，层态射族联合满当且仅当它在每个茎上联合满：局部提升给出芽的提升，反之选取提升芽的代表并缩小邻域即可局部提升截面。每个茎正是相应平展空间在该点的纤维。两个平展空间之间在基底上的映射是开映射，因为可在源与目标同时缩小到投影为同胚的开片，此时映射对应开集的包含。因此联合满族的像

> 续见 proofs/imp.qc-etale-open-images.2.md
