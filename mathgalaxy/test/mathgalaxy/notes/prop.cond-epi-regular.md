# Cond 的满态射都是正则的　`prop.cond-epi-regular`　·　说明
根 `../`

这里的核对是层范畴中的拉回。按 `prop.cond-limits-colimits`，它在每个测试空间 $T$ 上由满足 $f_T(x)=f_T(x')$ 的截面对组成。要使 $X\to Z$ 经过 $Y$，只需它在所有这样的截面对上取相同值。等价关系的反向构造见 `prop.cond-equivalence-effective`。

`def.condensed-set` 的定义将 Cond 视为 界内紧 Hausdorff 空间的小骨架（有限联合满射覆盖）上的集合值层，故把 `prop.sheaf-epi-regular` 的一般小景定理限制到这个景即可得到本命题；原有独立直接证明仍予保留。
