# 正负部刻画与非负部分和
`imp.conditional-convergence-positive-negative-parts-diverge` · 推出 · strong 边 · 根 `../`

`thm.absolute-convergence-positive-negative-parts` 绝对收敛的正负部刻画 + `thm.series-linearity` 收敛级数的线性组合 + `thm.monotone-convergence` 单调有界定理 → `thm.conditional-convergence-positive-negative-parts-diverge` 条件收敛的正负部均发散

若两部级数都收敛，正负部刻画给出 $\sum u_n$ 绝对收敛，与假设矛盾。若 $\sum u_n^+$ 收敛，由 $u_n^-=u_n^+-u_n$ 和收敛级数的线性性，$\sum u_n^-$ 也收敛。若 $\sum u_n^-$ 收敛，由 $u_n^+=u_n+u_n^-$ 同理得 $\sum u_n^+$ 收敛。因此两部级数都发散。两列部分和非递减，由单调有界定理知它们均无上界，故均趋于 $+\infty$。∎
