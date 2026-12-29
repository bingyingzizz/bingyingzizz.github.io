# 分别固定两组输入，再交换整块因子
`imp.exterior-graded-product` · 推出 · strong 边 · 根 `../`

`prop.exterior-algebra-components` 外代数的齐次分量与万有性质 + `thm.tensor-universal-property` 张量积的万有性质 → `prop.exterior-graded-product` 外积的良定义与分次交换律

由 `prop.exterior-algebra-components`，模外代数的各次齐次分量为相应模的外幂，并且拼接在这些分量上是良定义乘法。在 $R=K$ 时，按基构造的域上张量幂和模张量幂由张量积的万有性质逐次识别，重复因子的张量关系相对应；因而域上的外代数也有此乘法。对纯外积，两种括号顺序都得到同一串因子，交换两组需作 $ab$ 次相邻换位。把两个相邻因子同时换成它们的和，利用重复因子为零和双线性展开，得每次换位变号，故共得 $(-1)^{ab}$，再由双线性推广到一般齐次元。零次按标量乘法，$1$ 是单位。
