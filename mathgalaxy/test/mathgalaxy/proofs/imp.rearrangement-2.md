# 分别对实部、虚部作正负部分解
`imp.rearrangement-2` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 + `thm.comparison-test` 比较判别法 + `thm.series-linearity` 收敛级数的线性组合 + `def.complex` 复数 ℂ → `thm.rearrangement` 重排不变性

先设 $b_n\ge0$。对每个 $k$ 令 $J=\max_{1\le j\le k}\sigma(j)$，则 $\sum_{j=1}^k b_{\sigma(j)}\le\sum_{j=1}^J b_j$。由 `def.series` 对部分和取上确界，再对逆排列作反向比较，得到 $\sum b_{\sigma(j)}=\sum b_j$。特别地，取 $b_j=|a_j|$，据 `def.absolute-convergence` 重排后仍绝对收敛。

由 `def.complex`，对 $u_j=\operatorname{Re}a_j$ 或 $u_j=\operatorname{Im}a_j$，令 $u_j^\pm=\max\{\pm u_j,0\}$，则 $0\le u_j^\pm\le |a_j|$。由 `thm.comparison-test`，两个非负级数 $\sum u_j^\pm$ 都收敛，且由上段各自的和在重排下不变。由 `thm.series-linearity` 将它们相减，得到 $\sum u_{\sigma(j)}=\sum u_j$。

> 续见 proofs/imp.rearrangement-2.2.md
