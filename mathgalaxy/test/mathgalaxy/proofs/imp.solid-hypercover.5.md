# 超覆盖下降与分裂正合列的对偶
`imp.solid-hypercover` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `lem.stone-constant-acyclic` Stone 上常系数零调 + `thm.csz-free` 整值连续函数群的自由性 + `prop.bicomplex-spectral` 双复形给出谱序列 + `def.profinite-hypercover` 投射有限集的超覆盖 + `def.free-solid-group` 自由固态阿贝尔群 + `def.internal-hom` 内 Hom + `def.projective-object` 投射 / 内射对象 → `prop.solid-hypercover` 固态化把超覆盖变成正合列

$$E_1^{p,q}=H^q_{\mathrm{cond}}(S_p,\mathbb Z)\Longrightarrow H^{p+q}_{\mathrm{cond}}(S,\mathbb Z).$$
这里采用 Scholze 讲义命题 5.6 证明中使用的下降性质。由 `lem.stone-constant-acyclic`，各 $S_p$ 的正次上同调都消失，故只剩第零行，微分为各面拉回的交错和。又因 $S$ 本身正次上同调消失，增广列


> 续见 proofs/imp.solid-hypercover.6.md
