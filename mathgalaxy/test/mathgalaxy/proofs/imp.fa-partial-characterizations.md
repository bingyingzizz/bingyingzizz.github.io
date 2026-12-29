# 部分等距的投影与保范刻画
`imp.fa-partial-characterizations` · 推出 · strong 边 · 根 `../`

`thm.projection-subspace` 闭子空间的正交投影 + `thm.adjoint-hilbert` Hilbert 空间上伴随的存在与范数 + `thm.polarization` 极化恒等式 + `def.partial-isometry` 部分等距 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `prop.partial-isometry-criteria` 部分等距的等价判据

设 $M=(\ker u)^\perp$，$P$ 为到 $M$ 的正交投影。有界线性算子 $u$ 连续，因而核闭，故有正交分解 $H=M\oplus\ker u$，且 $uP=u$。 若 $u$ 在 $M$ 上保范，则由极化恒等式，对任意 $x,y$ 有 $\langle u^*ux,y\rangle=\langle uPx,uPy\rangle=\langle Px,Py\rangle=\langle Px,y\rangle$。所以 $u^*u=P$，从而 $uu^*u=u$。 由伴随的定义与唯一性，$(u^*)^*=u$。又由 $\langle STx,y\rangle=\langle Tx,S^*y\rangle=\langle x,T^*S^*y\rangle$ 得 $(ST)^*=T^*S^*$。 若 $uu^*u=u$，分别左乘和右乘 $u^*$，得 $u^*u$ 与 $uu^*$ 均幂等；二者自

> 续见 proofs/imp.fa-partial-characterizations.2.md
