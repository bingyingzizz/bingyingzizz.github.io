# 用坐标子式逐个提取外积系数
`imp.exterior-basis-vs` · 推出 · strong 边 · 根 `../`

`thm.exterior-power-finite-free-basis` 有限自由模外幂的基 + `thm.tensor-universal-property` 张量积的万有性质 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 → `prop.exterior-basis-vs` 外幂的基与维数

在 `thm.exterior-power-finite-free-basis` 中取 $R=K$、$M=V$。模张量幂与向量空间张量幂由张量积的万有性质逐次识别，含重复因子的纯张量关系相对应；故基定理给出的递增指标基就是本题的基。由子集个数的二项式系数公式得到维数（当 $k>n$ 时按零约定），空基和空外积的情形也包含在内。
