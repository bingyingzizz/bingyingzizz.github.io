# 投影 $X\times[0,1]\to X$ 诱导上同调同构
`imp.homotopy-invariant-cohomology` · 推出 · strong 边 · 根 `../`

**(a)** 由 `prop.topos-morphism-derived`，对 $0 < j < q$：$R^{j}\pi_{*}M$ 是预层 $V \mapsto H^{j}(V \times I, M) \cong H^{j}(V, M)$ 的层化，而后者层化为零（`prop.higher-cohomology-presheaf-zero`）。故 $R^{j}\pi_{*}M = 0$。

**(b)** 茎 $(R^{q}\pi_{*}M)_{x} = 0$。由 `prop.topos-morphism-derived` 与 `prop.stalk-of-sheafification`，茎中每个元素由某个 $\xi \in H^{q}(W \times I, M)$ 代表，其中 $W \ni x$ 为开邻域。由 `prop.higher-cohomology-presheaf-zero` 用于 $W \times I$，每点 $(x, t)$ 有邻域 $U_{t} \times J_{t}$ 使 $\xi$ 在其上为零。先由紧性取有限个 $J_t$ 覆盖 $I$，交对应的有限个 $U_t$ 得含 $x$ 的开集 $V$。由 `lem.lebesgue-number`，可取网格小于该覆盖的 Lebesgue 数的分点 $0 = t_{0} < t_{1} < \cdots < t_{N} = 1$，使每个 $\xi|_{V \times [t_{k}, t_{k+1}]} = 0$。

> 续见 proofs/imp.homotopy-invariant-cohomology.5.md
