# 紧参数空间会迫使所有自映射在端点一致连续
`imp.chaus-not-topos` · 推出 · strong 边 · 根 `../`

`def.chaus-pretopos` 紧 Hausdorff 空间构成预拓扑斯 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `ex.chaus-not-topos` 紧 Hausdorff 空间范畴不是拓扑斯

由 `prop.chaus-limits`，$\mathbf{CHaus}$ 中的积 $E\times I$ 带积拓扑。求值映射在其上连续，故 $|\operatorname{ev}(e,t)-\operatorname{ev}(e,1)|<1/2$ 定义了包含 $E\times\{1\}$ 的开集。对每个 $e$，可取包含 $(e,1)$ 且落在这个开集内的开矩形 $U_e\times(1-\delta_e,1]$，其中 $0<\delta_e<1$。由 $E$ 紧，有限个 $U_e$ 已覆盖 $E$。取相应 $\delta_e$ 的最小值 $\delta$，则 $1-\delta<s<1$ 时所有连续自映射都满足 $|f(s)-f(1)|<1/2$。

固定这样的 $s$，函数 $f(t)=\min\{1,(1-t)/(1-s)\}$ 连续且取值于 $I$，却有 $f(s)=1$、$f(1)=0$，矛盾。
