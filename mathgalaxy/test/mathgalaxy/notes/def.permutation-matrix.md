# 置换矩阵　`def.permutation-matrix`　·　说明
根 `../`

上述是按旧位置到新位置的行置换约定，等价地 $(P_\sigma A)_{ij}=a_{\sigma^{-1}(i),j}$。由各列是重排的标准基直接乘得 $P_\sigma^{\mathsf T}P_\sigma=P_\sigma P_\sigma^{\mathsf T}=I_n$，故 $P_\sigma^{-1}=P_{\sigma^{-1}}=P_\sigma^{\mathsf T}$。交换两行对应的换位矩阵是由单位矩阵做一次初等行变换得到的初等矩阵。一般置换矩阵不一定只需一次初等行变换，例如三元素循环同时改变三行。
