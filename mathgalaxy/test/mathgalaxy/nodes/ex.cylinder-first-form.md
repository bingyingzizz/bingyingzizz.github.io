# 圆柱的第一基本形式　`ex.cylinder-first-form`
圆柱面的第一基本形式与局部等距
layer 31 · 例 · 曲面论 · 微分几何+geometry
[在星图里打开](../#n=ex.cylinder-first-form)　·　[节点索引](../index.md)

所属主题 · [第一基本形式](./def.first-fundamental-form.md)

取半径 $R>0$ 和参数映射 $r(u,v)=(R\cos u,R\sin u,v)$，其中 $u,v\in\mathbb R$。在任意长度小于 $2\pi$ 的开区间内限制 $u$，得到局部坐标。此时

$$E = \langle r_{u}, r_{u}\rangle = R^{2},\quad F = \langle r_{u}, r_{v}\rangle = 0,\quad G = \langle r_{v}, r_{v}\rangle = 1,$$

即第一基本形式 $\mathrm{I} = R^{2}\,\mathrm{d}u^{2} + \mathrm{d}v^{2}$，Gauss 曲率 $K = 0$。圆柱面与平面局部等距，但不能整体等距。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.cylinder-first-form.2.md)

refs: do Carmo, Differential Geometry of Curves and Surfaces, §2-5（圆柱的例子）

> 说明见 `notes/ex.cylinder-first-form.md`

引用：`ex.cylinder-first-form`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
