# 先隔开分支值，再延拓单形的提升
`imp.branched-cover-triangulation` · 推出 · strong 边 · 根 `../`

`prop.branched-cover-degree` 分支覆盖的次数与纤维重数 + `thm.rado` Radó 定理 + `def.barycentric-subdivision` 重心重分 + `thm.lifting` 同伦提升定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `def.simplicial-map` 单纯映射 + `lem.subdivision-realization` 重分实现同胚 + `thm.covering-path-lifting` 道路提升定理 → `prop.branched-cover-triangulation` 分支覆盖下的适配剖分

**提升。** 对正维闭单形，若有分支值顶点就暂时去掉它。余下部分仍凸，且在 $X\setminus B$ 内。由 `thm.covering-path-lifting`，指定一个内点及其一个原像，沿道路作提升。任意两条同端点道路在此凸集中相对端点同伦，由同伦提升，终点相同。由局部覆叠图可知所得截面连续。对该内点的全部原像这样做，就得到 $d$ 张在去掉分支值的部分互不相交且覆盖全部原像的截面。

> 续见 proofs/imp.branched-cover-triangulation.4.md
