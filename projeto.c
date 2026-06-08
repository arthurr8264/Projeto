#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Função auxiliar para exibir o estado atual do vetor no terminal
void printVetor(int arr[], int n, int inserido) {
    for (int i = 0; i < n; i++) {
        if (i == inserido) {
            printf("[%d]* ", arr[i]); // Elemento que acabou de se posicionar
        } else {
            printf("%d ", arr[i]);
        }
    }
    printf("\n");
}

// Algoritmo de Insertion Sort com rastreamento visual
void insertionSort(int arr[], int n) {
    int i, chave, j;
    for (i = 1; i < n; i++) {
        chave = arr[i];
        j = i - 1;
        
        // Move os elementos que são maiores que a chave para uma posição à frente
        while (j >= 0 && arr[j] > chave) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = chave;
        
        // Exibe o progresso passo a passo
        printf("Passo %d (Inseriu %d): \n", i, chave);
        printVetor(arr, n, j + 1);
    }
}

int main() {
    // Abre o arquivo CSV externo para leitura
    FILE *arquivo = fopen("dados.csv", "r");
    if (!arquivo) {
        printf("Erro: Nao foi possivel abrir o arquivo dados.csv\n");
        return 1;
    }

    int vetor[1000];
    int totalElementos = 0;
    char linha[1024];

    // Faz o parsing do arquivo limpando as virgulas e quebras de linha
    while (fgets(linha, sizeof(linha), arquivo)) {
        char *token = strtok(linha, ",\n\r");
        while (token != NULL) {
            vetor[totalElementos++] = atoi(token);
            token = strtok(NULL, ",\n\r");
        }
    }
    fclose(arquivo);

    printf("=== VETOR ORIGINAL INICIAL ===\n");
    printVetor(vetor, totalElementos, -1);
    
    printf("\n--- INICIANDO A ORDENACAO ---\n");
    insertionSort(vetor, totalElementos);
    
    printf("\n=== VETOR FINAL ORDENADO ===\n");
    printVetor(vetor, totalElementos, -1);
    
    return 0;
}