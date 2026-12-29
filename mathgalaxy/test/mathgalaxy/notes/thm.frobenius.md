# Frobenius 定理　`thm.frobenius`　·　说明
根 `../`

两种证明分别用横截面归纳和对易标架构造平坦坐标。得到平坦坐标后，极大叶的构造见 `lem.flat-distribution-leaves`。由积分流形反推对合性见 `lem.integral-manifold-involutive`。

第一种证明先把一个非零场拉直，再在横截面上降秩。沿被拉直的方向，剩余场中横截于预期积分叶的那些分量满足齐次线性系统，零初值和唯一性才保证它们恒为零；对合性本身不要求每个系数沿该方向恒定。
