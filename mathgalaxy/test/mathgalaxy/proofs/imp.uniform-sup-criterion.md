# 先将允许误差减半，再取上确界
`imp.uniform-sup-criterion` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.uniform-cauchy` 一致 Cauchy 列 + `def.sup-inf` 确界 → `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据

设 $\varepsilon>0$。若一致收敛，可取同一个 $N$，使 $n\ge N$ 时每点的误差都小于 $\varepsilon/2$。它们的上确界至多为 $\varepsilon/2$，因而小于 $\varepsilon$。反之，若上确界小于 $\varepsilon$，则每点误差都小于 $\varepsilon$。将误差换成 $|f_m(x)-f_n(x)|$，同时要求 $m,n\ge N$，两步分别给出一致 Cauchy 条件的必要性和充分性。空集上两个条件都自动成立。
