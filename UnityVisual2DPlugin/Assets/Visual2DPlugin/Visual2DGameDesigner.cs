using UnityEngine;
using System.Collections;

namespace Visual2D
{
    /// <summary>
    /// Main component for the Visual 2D Game Designer plugin
    /// </summary>
    public class Visual2DGameDesigner : MonoBehaviour
    {
        [Header("Game Design Settings")]
        public bool isDesignMode = true;
        
        [Header("Grid Settings")]
        public float gridSize = 1.0f;
        public Color gridColor = new Color(1f, 1f, 1f, 0.2f);
        public bool showGrid = true;
        
        [Header("Visual Elements")]
        public GameObject[] availablePrefabs;
        
        private void OnValidate()
        {
            gridSize = Mathf.Max(0.1f, gridSize);
        }
        
        private void OnDrawGizmos()
        {
            if (showGrid && isDesignMode)
            {
                DrawGrid();
            }
        }
        
        private void DrawGrid()
        {
            Vector3 center = transform.position;
            Gizmos.color = gridColor;
            
            // Draw grid lines
            for (float x = -10; x <= 10; x += gridSize)
            {
                Gizmos.DrawLine(new Vector3(x, -10, 0), new Vector3(x, 10, 0));
            }
            
            for (float y = -10; y <= 10; y += gridSize)
            {
                Gizmos.DrawLine(new Vector3(-10, y, 0), new Vector3(10, y, 0));
            }
        }
    }
}