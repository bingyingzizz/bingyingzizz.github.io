# 部分等距的投影与保范刻画
`imp.fa-partial-characterizations` · 推出 · strong 边 · 根 `../`

`thm.projection-subspace` 闭子空间的正交投影 + `thm.adjoint-hilbert` Hilbert 空间上伴随的存在与范数 + `thm.polarization` 极化恒等式 + `def.partial-isometry` 部分等距 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 → `prop.partial-isometry-criteria` 部分等距的等价判据

伴，故由 `prop.orthogonal-projection-criterion` 知它们都是正交投影。 反之，若 $u^*u$ 是正交投影，则 $\|ux\|^2=\langle u^*ux,x\rangle=\|u^*ux\|^2$，故其核为 $\ker u$，于是 $u^*u=P$ 且 $u$ 在 $M$ 上保范。若 $uu^*$ 是正交投影，对 $u^*$ 应用已证结论得 $u^*uu^*=u^*$，取伴随即得 $uu^*u=u$。最后，由该恒等式及 $uu^*H\subseteq uH$ 知 $uu^*H=uH$。
