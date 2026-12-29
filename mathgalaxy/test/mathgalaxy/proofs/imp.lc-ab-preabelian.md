# 构造核与余核并给出反例
`imp.lc-ab-preabelian` · 推出 · strong 边 · 根 `../`

`thm.tykhonov` Tychonoff 定理 + `def.locally-compact-space` 局部紧空间 + `def.abelian-category` 阿贝尔范畴 + `def.pre-abelian-category` 预阿贝尔范畴 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 → `prop.lc-ab-preabelian` 局部紧阿贝尔群不是阿贝尔范畴

**预阿贝尔性。** 态射按逐点加法构成阿贝尔群，复合双线性。零群是零对象，有限积群配积拓扑，由 `thm.tykhonov`，紧邻域的有限积仍紧，故满足 `def.locally-compact-space`；这也是余积，因为从各因子给出的连续同态可唯一地逐坐标相加为连续同态。因此范畴可加。由 `prop.abhaus-strict-exact`，核为闭子群配子空间拓扑、余核为商掉像的闭包并配商拓扑。闭子群与紧邻域相交仍是其紧邻域；闭子群的商为 Hausdorff，商映射是开映射，因而把紧邻域映成紧邻域，故二者仍局部紧。它们在 Hausdorff 拓扑阿贝尔群中的泛性质限制到局部

> 续见 proofs/imp.lc-ab-preabelian.2.md
