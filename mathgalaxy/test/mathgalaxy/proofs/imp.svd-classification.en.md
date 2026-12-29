# imp.svd-classification · implication · draft translation

thm.svd + prop.unitary-matrix-criteria + prop.conjugate-transpose-laws ⇒ prop.svd-classification

Compare the left and right bases in two singular value decompositions

If the singular values agree, take singular value decompositions in decreasing order, $A=U\Sigma V^\dagger$ and $B=U'\Sigma (V')^\dagger$. Set $P=U'U^\dagger$ and $Q=V'V^\dagger$. By the conjugate-transpose product rule and the criterion for unitarity, $P^\dagger P=I_m$ and $Q^\dagger Q=I_n$ (the matrix dimensions are $m\times n$), and $PAQ^\dagger=B$.

> continued in proofs/imp.svd-classification.en.2.md
