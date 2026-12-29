# 自由消解对偶与紧提升
`imp.rhom-discrete-circle` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `thm.pid-injective-divisible` 内射等价于可除 + `thm.tykhonov` Tychonoff 定理 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.continuous-hom-condensed` 连续同态与内部 Hom + `prop.exact-to-triangle` 正合列给出导出三角 → `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom

两端由 `thm.tykhonov` 为紧 Hausdorff 群，且基数至多为 $2^{\max(\aleph_0,|A|,|B|)}<\kappa$。以整个源空间作紧提升（其像覆盖目标的每个紧子集，无须选连续截面），再用 `prop.exact-sequence-topo-ab`，可知凝聚态化后 $f^*$ 仍满，核为拓扑核的凝聚态化。故上述两项复形仅有零次上同调，即内部 Hom。离散空间由单点探测生成，按 `prop.continuous-hom-condensed` 此核正是带紧开拓扑的 $D^\vee$。
