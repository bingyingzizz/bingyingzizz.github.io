# 逐坐标构造避开全部柱集的点
`imp.ac-tykhonov` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `lem.alexander-subbase` Alexander 子基引理 + `def.product-topology` 积拓扑 + `def.compact` 紧 → `thm.tykhonov` Tychonoff 定理

空积是单点空间，若某个因子为空则积为空，两种情形都紧。由 `def.product-topology`，单个坐标投影下开集的原像构成子基。按 `lem.alexander-subbase`，只需检验这些柱集组成的覆盖。对非空指标集，设 $X=\prod_i X_i$ 有一个坐标柱集组成的覆盖却无有限子覆盖。令 $\mathcal U_i$ 收集使 $p_i^{-1}(U)$ 属于此覆盖的所有开集 $U\subseteq X_i$。若它覆盖 $X_i$，由紧性可取有限子覆盖，这些开集在 $p_i$ 下的原像就是原覆盖的有限多个成员，且仍覆盖 $X$，矛盾。故各 $X_i\setminus\bigcup\mathcal U_i$ 均非空，选择公理给出同时落在这些补集中的各坐标 $x_i$。点 $(x_i)_i$ 不属于原覆盖的任何成员，矛盾。
