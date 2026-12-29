# 用形算子自伴性与标架展开计算系数
`imp.dg-II` · 推出 · strong 边 · 根 `../`

`def.second-fundamental-form` 第二基本形式 + `prop.weingarten-self-adjoint` 形算子的自伴性 + `lem.adapted-frame` 适配标架的余标架展开 → `prop.second-form-coordinates` 第二基本形式的坐标表示

$$II = -\sum_{i,j}c_{ij}\,\omega^{i}\omega^{j} = \sum_{i,j}h_{ij}\,\omega^{i}\omega^{j} = h_{11}(\omega^{1})^{2}+2h_{12}\omega^{1}\omega^{2}+h_{22}(\omega^{2})^{2}.$$

换成参数 $(u,v)$ 就是 $L\,\mathrm{d}u^{2}+2M\,\mathrm{d}u\,\mathrm{d}v+N\,\mathrm{d}v^{2}$：$h_{ij}$ 与 $L, M, N$ 是同一双线性形式在两组基下的矩阵元。具体地，把两个坐标切向量在正交标架中的坐标作为列组成矩阵 $P$，则坐标基下的矩阵为 $P^{\mathsf T}(h_{ij})P$，混合项由对称性出现两次。∎
